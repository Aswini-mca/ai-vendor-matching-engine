import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import Container from "react-bootstrap/Container";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import api from "../services/api";
import VendorCard from "../components/VendorCard";

function Recommendations() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [recommendations, setRecommendations] = useState([]);

    const [requirement, setRequirement] = useState(null);

    useEffect(() => {

        fetchRecommendations();

    }, []);

    const fetchRecommendations = async () => {

        try {

            const response = await api.get(

                `/requirements/${id}/recommendations`

            );

            setRequirement(response.data.requirement);
            const sorted = [...response.data.recommendations].sort(
               (a, b) => b.score - a.score
            );
            setRecommendations(sorted);
            // setRecommendations(response.data.recommendations);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    const inviteVendor = async (vendorId) => {

        try {

            await api.post("/invitations", {

                requirement: requirement._id,

                vendor: vendorId

            });

            alert("Vendor invited successfully!");

        } catch (err) {
            console.log(err)
            alert("Unable to invite vendor.");

        }

    };

    if (loading)

        return (

            <Container className="text-center mt-5">

                <Spinner animation="border" />

            </Container>

        );

    return (

        <Container className="mt-4">

            <Alert variant="primary">

                <h4>

                    Vendor Recommendations

                </h4>

                <p className="mb-0">

                    Event:

                    <strong>

                        {" "}

                        {requirement.eventType}

                    </strong>

                    {" | "}

                    City:

                    <strong>

                        {" "}

                        {requirement.city}

                    </strong>

                    {" | "}

                    Budget:

                    <strong>

                        {" "}

                        ₹{Number(requirement.budget).toLocaleString()}

                    </strong>

                </p>

            </Alert>

            <Row>

                {

                    recommendations.map((item) => (

                        <Col

                            md={6}

                            lg={4}

                            key={item.vendor._id}

                        >

                            <VendorCard

                                vendorData={item}

                                onInvite={inviteVendor}

                            />

                        </Col>

                    ))

                }

            </Row>

        </Container>

    );

}

export default Recommendations;