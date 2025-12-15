
import { useState, useEffect, useRef } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Navbar,
  Badge,
  Alert,
  ListGroup,
  Spinner,
} from "react-bootstrap";

/* Import your local JPEGs */
import imgP001 from "./assets/p001.png";
import imgP002 from "./assets/p002.png";
import imgP003 from "./assets/p003.png";
import imgP004 from "./assets/p004.png";

function App() {
  const SERVER = "ws://192.168.1.47:8765";
  const TOKEN = "my_secret_robot_password_123";
  const [status, setStatus] = useState("Connecting...");
  const [logs, setLogs] = useState([]);
  const ws = useRef(null);

  const products = [
    { id: "1", sku: "P001", name: "Product 1", image: imgP001 },
    { id: "2", sku: "P002", name: "Product 2", image: imgP002 },
    { id: "3", sku: "P003", name: "Product 3", image: imgP003 },
    { id: "4", sku: "P004", name: "Product 4", image: imgP004 },
  ];

  const addLog = (msg) => {
    setLogs((prev) => [...prev, `${new Date().toLocaleTimeString()} → ${msg}`]);
  };

  const connect = () => {
    setStatus("Connecting to robot server...");
    addLog("Connecting...");
    ws.current = new WebSocket(SERVER);

    ws.current.onopen = () => {
      addLog("Connected! Sending INIT...");
      ws.current.send(
        JSON.stringify({
          sender_id: "ORDER_UI",
          event: "INIT",
          payload: { token: TOKEN, role: "ORDER_UI" },
        })
      );
      setStatus("Connected – Ready to send orders!");
    };

    ws.current.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
        addLog(`← ${data.event}: ${JSON.stringify(data.payload)}`);
        if (data.event === "ORDER_RECEIVED") {
          setStatus(`Order ${data.payload.product} RECEIVED! Robot moving...`);
        }
        if (data.event === "WORKFLOW_COMPLETE") {
          setStatus(`${data.payload.product} DELIVERED!`);
        }
        if (data.event === "CONNECTED") {
          addLog("Server confirmed connection");
        }
      } catch {
        addLog("Raw: " + e.data);
      }
    };

    ws.current.onerror = () => {
      addLog("WebSocket error");
      setStatus("Connection error");
    };

    ws.current.onclose = () => {
      addLog("Disconnected. Reconnecting in 3s...");
      setStatus("Reconnecting...");
      setTimeout(connect, 3000);
    };
  };

  const sendOrder = (productSku) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      const msg = {
        sender_id: "ORDER_UI",
        event: "NEW_ORDER",
        payload: { product: productSku },
      };
      ws.current.send(JSON.stringify(msg));
      addLog(`→ Sent order: ${productSku}`);
      setStatus(`Order sent: ${productSku} – waiting...`);
    } else {
      addLog("Not connected yet!");
    }
  };

  useEffect(() => {
    connect();
    return () => ws.current?.close();
  }, []);

  const statusVariant = (() => {
    if (status.includes("DELIVERED")) return "success";
    if (status.includes("RECEIVED") || status.includes("sent")) return "warning";
    if (status.includes("error") || status.includes("Reconnecting")) return "danger";
    return "secondary";
  })();

  return (
    <div className="app-dark">
      {/*  Navbar stays a consistent height and content is centered */}
      <Navbar
        bg="dark"
        data-bs-theme="dark"
        className="mb-4 border-bottom border-secondary app-navbar"
      >
        <Container>
          {/* Brand name only (logo removed) */}
          <Navbar.Brand className="text-white d-flex align-items-center gap-2">
            <span>OrderDesk</span>
          </Navbar.Brand>

          <div className="d-flex align-items-center gap-3">
            {(status.includes("Connecting") || status.includes("Reconnecting")) && (
              <Spinner animation="border" role="status" size="sm" variant="light">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            )}
            <Badge bg="light" text="dark">
              {ws.current?.readyState === WebSocket.OPEN ? "Online" : "Offline"}
            </Badge>
          </div>
        </Container>
      </Navbar>

      <Container>
        <Alert variant={statusVariant} className="shadow-sm status-alert">
          {status}
        </Alert>

        <Row xs={1} md={2} lg={4} className="g-4 mb-4">
          {products.map((p) => (
            <Col key={p.id}>
              <Card className="product-card h-100 bg-dark text-white border border-secondary">
                {/* Per-product class for canvas height control */}
                <div className={`image-canvas img-${p.sku.toLowerCase()}`}>
                  <img src={p.image} alt={p.name} className="product-img" />
                </div>
                <Card.Body>
                  <Card.Title className="d-flex justify-content-between align-items-center">
                    <span>{p.name}</span>
                    <Badge bg="secondary">{p.sku}</Badge>
                  </Card.Title>
                  <Button
                    variant="light"
                    className="w-100 fw-semibold"
                    onClick={() => sendOrder(p.sku)}
                  >
                    Order {p.sku}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Card className="bg-dark text-white border border-secondary log-card">
          <Card.Header className="d-flex justify-content-between align-items-center">
            <span className="fw-bold">Event Log</span>
            <Badge bg="secondary">{logs.length}</Badge>
          </Card.Header>
          <Card.Body className="p-0">
            <ListGroup variant="flush" className="log-list">
              {logs.length === 0 ? (
                <ListGroup.Item className="bg-dark text-muted">
                  Waiting for events…
                </ListGroup.Item>
              ) : (
                logs.map((log, i) => (
                  <ListGroup.Item
                    key={i}
                    className="bg-dark text-white border-secondary"
                  >
                    {log}
                  </ListGroup.Item>
                ))
              )}
            </ListGroup>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default App;
