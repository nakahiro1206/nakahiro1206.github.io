#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Protocol {
    NoComm,
    Broadcast,
    Gossip,
    Reputation,
}

impl Protocol {
    pub fn from_str(s: &str) -> Protocol {
        match s {
            "broadcast" => Protocol::Broadcast,
            "gossip" => Protocol::Gossip,
            "reputation" => Protocol::Reputation,
            _ => Protocol::NoComm,
        }
    }

    pub fn as_str(&self) -> &'static str {
        match self {
            Protocol::NoComm => "no_comm",
            Protocol::Broadcast => "broadcast",
            Protocol::Gossip => "gossip",
            Protocol::Reputation => "reputation",
        }
    }
}
