import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import Button from "react-bootstrap/Button";
import ProgressBar from "react-bootstrap/ProgressBar";
import ListGroup from "react-bootstrap/ListGroup";
import Table from "react-bootstrap/Table";

import {
    FaStar,
    FaMapMarkerAlt,
    FaBriefcase,
    FaChartLine,
    FaCheckCircle
} from "react-icons/fa";

function VendorCard({ vendorData, onInvite }) {

    const {
        vendor,
        score,
        confidence,
        bookingProbability,
        scoreBreakdown,
        reasons
    } = vendorData;

    const confidenceVariant =
        confidence === "High"
            ? "success"
            : confidence === "Medium"
            ? "warning"
            : "danger";

    return (

        <Card className="vendor-card shadow-sm mb-4">

            <Card.Body>

                <div className="d-flex justify-content-between align-items-start">

                    <div>

                        <h4>{vendor.name}</h4>

                        <p className="text-muted">

                            <FaMapMarkerAlt className="text-danger me-2"/>

                            {vendor.city}

                        </p>

                    </div>

                    <Badge bg="success" className="fs-6">

                        {score} %

                    </Badge>

                </div>

                <hr />

                <div className="mb-3">

                    <p>

                        <FaStar className="text-warning me-2"/>

                        Rating

                        <strong>

                            {" "}

                            {vendor.rating}/5

                        </strong>

                    </p>

                    <p>

                        <FaBriefcase className="me-2"/>

                        Experience

                        <strong>

                            {" "}

                            {vendor.experience}

                        </strong>

                        {" "}Years

                    </p>

                </div>

                <div className="mb-3">

                    <strong>

                        Match Score

                    </strong>

                    <ProgressBar

                        now={score}

                        label={`${score}%`}
                        variant="success"

                    />

                </div>

                <div className="mb-3">

                    <strong>

                        Booking Probability

                    </strong>

                    <ProgressBar

                        now={bookingProbability}

                        label={`${bookingProbability}%`}
                        variant="info"

                    />

                </div>

                <div className="mb-3">

                    <strong>

                        Confidence

                    </strong>

                    <br />

                    <Badge bg={confidenceVariant}>

                        {confidence}

                    </Badge>

                </div>

                <h5 className="mt-4">

                    <FaChartLine className="me-2"/>

                    Score Breakdown

                </h5>

                <Table bordered hover size="sm">

                    <tbody>

                        <tr>

                            <td>Location</td>

                            <td>{scoreBreakdown.location}/25</td>

                        </tr>

                        <tr>

                            <td>Budget</td>

                            <td>{scoreBreakdown.budget}/25</td>

                        </tr>

                        <tr>

                            <td>Theme</td>

                            <td>{scoreBreakdown.theme}/20</td>

                        </tr>

                        <tr>

                            <td>Rating</td>

                            <td>{scoreBreakdown.rating}/15</td>

                        </tr>

                        <tr>

                            <td>Response</td>

                            <td>{scoreBreakdown.responseRate}/10</td>

                        </tr>

                        <tr>

                            <td>Experience</td>

                            <td>{scoreBreakdown.experience}/5</td>

                        </tr>

                    </tbody>

                </Table>

                <h5>

                    Why Recommended?

                </h5>

                <ListGroup className="mb-3">

                    {

                        reasons.map((reason,index)=>(

                            <ListGroup.Item key={index}>

                                <FaCheckCircle
                                    className="text-success me-2"
                                />

                                {reason}

                            </ListGroup.Item>

                        ))

                    }

                </ListGroup>

                <Button

                    variant="primary"

                    className="w-100"

                    onClick={()=>
                        onInvite(vendor._id)
                    }

                >

                    Invite Vendor

                </Button>

            </Card.Body>

        </Card>

    );

}

export default VendorCard;