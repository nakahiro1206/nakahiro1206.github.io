use serde::Serialize;

pub struct Agent {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub belief: f32,
    pub confidence: f32,
    pub stubborn: bool,
    pub trust: Vec<f32>,
}

#[derive(Serialize, Clone)]
pub struct AgentView {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub belief: f32,
    pub confidence: f32,
    pub stubborn: bool,
}

impl Agent {
    pub fn view(&self) -> AgentView {
        AgentView {
            id: self.id,
            x: self.x,
            y: self.y,
            belief: self.belief,
            confidence: self.confidence,
            stubborn: self.stubborn,
        }
    }
}
