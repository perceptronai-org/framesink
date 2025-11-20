use crate::graph::{Edge, Node, PipelineGraph};
use std::collections::{HashMap, HashSet};

/// Generate a gst-launch command from the provided graph.
/// This is intentionally naive: we assume a simple linear chain and do not validate the graph.
#[tauri::command]
pub fn generate_gst_launch(graph: PipelineGraph) -> String {
    if graph.nodes.is_empty() {
        return "gst-launch-1.0".to_string();
    }

    let node_lookup: HashMap<_, _> = graph
        .nodes
        .iter()
        .map(|node| (node.id.clone(), node))
        .collect();

    let mut incoming = HashSet::new();
    let mut adjacency = HashMap::new();

    for Edge { from, to } in &graph.edges {
        incoming.insert(to.clone());
        adjacency.insert(from.clone(), to.clone());
    }

    // Pick the first node without incoming edges, otherwise fall back to the first node.
    let start_id = graph
        .nodes
        .iter()
        .find(|node| !incoming.contains(&node.id))
        .map(|node| node.id.clone())
        .unwrap_or_else(|| graph.nodes[0].id.clone());

    let mut ordered_nodes = Vec::new();
    let mut current = Some(start_id.clone());
    let mut visited = HashSet::new();

    while let Some(id) = current {
        if !visited.insert(id.clone()) {
            break; // Prevent cycles from causing infinite loops.
        }

        if let Some(node) = node_lookup.get(&id) {
            ordered_nodes.push(node);
        }

        current = adjacency.get(&id).cloned();
    }

    let pipeline = ordered_nodes
        .iter()
        .map(|node| node_to_gst_element(node))
        .collect::<Vec<_>>()
        .join(" ! ");

    format!("gst-launch-1.0 {}", pipeline.trim())
}

fn node_to_gst_element(node: &Node) -> String {
    if node.params.is_empty() {
        return node.element.clone();
    }

    let mut pairs: Vec<_> = node.params.iter().collect();
    pairs.sort_by(|a, b| a.0.cmp(b.0));

    let args = pairs
        .into_iter()
        .map(|(key, value)| format!("{}={}", key, value))
        .collect::<Vec<_>>()
        .join(" ");

    format!("{} {}", node.element, args)
}
