import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

import { useNavigate } from "react-router-dom";

function Home(){

    const navigate = useNavigate();

    return(

        <Container className="mt-5">

            <Card className="shadow-lg border-0">

                <Card.Body className="text-center p-5">

                    <h1>

                        AI Vendor Matching Engine

                    </h1>

                    <p className="lead">

                        Find the most suitable celebration vendors using
                        intelligent ranking and explainable recommendations.

                    </p>

                    <Button

                        size="lg"

                        onClick={()=>navigate("/create-requirement")}

                    >

                        Start Matching Vendors

                    </Button>

                </Card.Body>

            </Card>

        </Container>

    );

}

export default Home;