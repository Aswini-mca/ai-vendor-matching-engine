import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";

import {
    Container,
    Card,
    Form,
    Button
} from "react-bootstrap";

function RequirementForm() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        customerName: "",

        eventType: "",

        city: "",

        budget: "",

        guests: "",

        theme: "Traditional",

        eventDate: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post(
                "/requirements",
                formData
            );

            navigate(
                "/recommendations/" + response.data.requirementId
            );

        } catch (err) {
            console.log(err);
            alert("Unable to create requirement.");

        }

    };

    return (

        <Container className="mt-4">

            <Card>

                <Card.Body>

                    <h3>Create Requirement</h3>

                    <Form onSubmit={handleSubmit}>

                        <Form.Group className="mb-3">

                            <Form.Label>

                                Customer Name

                            </Form.Label>

                            <Form.Control

                                name="customerName"

                                onChange={handleChange}

                                required

                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>

                                Event Type

                            </Form.Label>

                            <Form.Select

                                name="eventType"

                                onChange={handleChange}

                                required
                            >

                                <option>Choose...</option>

                                <option>Wedding</option>

                                <option>Birthday</option>

                                <option>Reception</option>

                            </Form.Select>

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>

                                City

                            </Form.Label>

                            <Form.Control

                                name="city"

                                onChange={handleChange}

                                required

                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>

                                Budget

                            </Form.Label>

                            <Form.Control

                                type="number"

                                name="budget"

                                min="1"

                                onChange={handleChange}

                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>

                                Guests

                            </Form.Label>

                            <Form.Control

                                type="number"

                                name="guests"

                                min="1"

                                onChange={handleChange}

                            />

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>

                                Theme

                            </Form.Label>

                            <Form.Select

                                name="theme"

                                value={formData.theme}
                                
                                onChange={handleChange}

                            >

                                <option>Traditional</option>

                                <option>Modern</option>

                                <option>Luxury</option>

                            </Form.Select>

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>

                                Event Date

                            </Form.Label>

                            <Form.Control

                                type="date"

                                name="eventDate"

                                min={new Date().toISOString().split("T")[0]}

                                onChange={handleChange}

                            />

                        </Form.Group>

                        <Button
                            type="submit"
                        >
                            Find Vendors
                        </Button>

                    </Form>

                </Card.Body>

            </Card>

        </Container>

    );

}

export default RequirementForm;