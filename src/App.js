import "./App.css";
import { Container, Row, Col, Card } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import product from "./product";

const firstName = "";

function App() {
  const hasName = Boolean(firstName && firstName.trim());
  return (
    <Container
      className="py-5"
      style={{ minHeight: "100vh", background: "#0f172a" }}
    >
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card
            className="shadow-lg border-0"
            style={{ overflow: "hidden", borderRadius: 16 }}
          >
            <Image
              className="w-100"
              style={{ objectFit: "cover", height: 280 }}
            />
            <Card.Body>
              <Card.Title className="fs-3 mb-2">
                <Name />
              </Card.Title>
              <Card.Subtitle className="text-primary fw-semibold mb-3">
                <Price />
              </Card.Subtitle>
              <Card.Text className="text-muted">
                <Description />
              </Card.Text>
            </Card.Body>
          </Card>

          
        </Col>
      </Row>
    </Container>
  );
}

export default App;
