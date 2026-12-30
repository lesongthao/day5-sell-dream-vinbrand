"""Bộ kiểm định tĩnh lược đồ pam.workflow v1 cho đồ thị Pilot Vinmec Day 5."""

from __future__ import annotations

from collections import deque
import re
from typing import Any

VALID_NODE_TYPES: frozenset[str] = frozenset(
    {"ask", "media", "text", "image", "video", "speech", "music", "transcribe", "agent", "if", "foreach"}
)
STEP_REF_RE = re.compile(r"(?:@step:|\(step:)([A-Za-z0-9_-]+)")


def _is_acyclic(node_ids: list[str], edges: list[dict[str, Any]]) -> bool:
    """Kiểm tra đồ thị không có chu trình bằng thuật toán sắp xếp tô-pô Kahn."""
    indeg: dict[str, int] = {nid: 0 for nid in node_ids}
    adj: dict[str, list[str]] = {nid: [] for nid in node_ids}
    for edge in edges:
        src, dst = edge.get("source"), edge.get("target")
        if src in adj and dst in indeg:
            adj[src].append(dst)
            indeg[dst] += 1
    queue = deque([nid for nid, deg in indeg.items() if deg == 0])
    visited = 0
    while queue:
        cur = queue.popleft()
        visited += 1
        for nxt in adj[cur]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                queue.append(nxt)
    return visited == len(node_ids)


def _check_refs_and_branches(
    node_map: dict[str, dict[str, Any]],
    edges: list[dict[str, Any]],
) -> list[str]:
    """Kiểm tra điều kiện cổng if, cấu hình refs tường minh và tham chiếu @step trong prompt."""
    errors: list[str] = []
    if_nodes = {nid for nid, n in node_map.items() if n.get("type") == "if"}
    for nid, node in node_map.items():
        cfg = node.get("config", {})
        if node.get("type") == "if":
            cond_ref = str(cfg.get("ref", "")).replace("@step:", "").replace("step:", "")
            if cond_ref and cond_ref not in node_map:
                errors.append(f"Node if {nid} trỏ tới nguồn không tồn tại ({cond_ref}).")
            ports = {e.get("port") for e in edges if e.get("source") == nid}
            if not {"then", "else"}.issubset(ports):
                errors.append(f"Node if {nid} thiếu đủ 2 cổng then và else.")
        for ref_item in cfg.get("refs", []):
            ref_id = str(ref_item.get("ref", "")).replace("step:", "")
            if ref_id not in node_map:
                errors.append(f"Node {nid} khai báo refs không tồn tại ({ref_id}).")
            elif ref_id in if_nodes:
                errors.append(f"Node {nid} không được trỏ refs trực tiếp vào node if ({ref_id}).")
        for ref_id in STEP_REF_RE.findall(str(cfg.get("prompt", ""))):
            if ref_id not in node_map:
                errors.append(f"Node {nid} tham chiếu @step không tồn tại ({ref_id}).")
    return errors


def validate_workflow_document(doc: dict[str, Any]) -> list[str]:
    """Kiểm định toàn bộ bất biến lược đồ pam.workflow v1 cho đồ thị Pilot Vinmec."""
    if doc.get("kind") != "pam.workflow" or doc.get("version") != 1:
        return ["Tệp không đúng chuẩn kind='pam.workflow', version=1."]
    graph = doc.get("workflow", {}).get("graph", {})
    nodes: list[dict[str, Any]] = graph.get("nodes", [])
    edges: list[dict[str, Any]] = graph.get("edges", [])

    errors: list[str] = []
    node_map: dict[str, dict[str, Any]] = {}
    for node in nodes:
        nid, ntype = node.get("id"), node.get("type")
        if not nid or nid in node_map:
            errors.append(f"Thiếu hoặc trùng id node: {nid!r}")
        if ntype not in VALID_NODE_TYPES:
            errors.append(f"Loại node không hợp lệ ở {nid!r}: {ntype!r}")
        node_map[str(nid)] = node

    for edge in edges:
        if edge.get("source") not in node_map or edge.get("target") not in node_map:
            errors.append(f"Cạnh {edge.get('id')} trỏ tới node không tồn tại.")

    if not _is_acyclic(list(node_map.keys()), edges):
        errors.append("Đồ thị Pilot Vinmec chứa chu trình.")

    errors.extend(_check_refs_and_branches(node_map, edges))
    return errors
