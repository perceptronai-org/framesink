#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod commands;
mod graph;

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![commands::generate_gst_launch])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
