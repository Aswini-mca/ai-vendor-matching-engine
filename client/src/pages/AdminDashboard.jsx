import { useEffect, useState } from "react";

import api from "../services/api";

import {

Container,

Row,

Col,

Card,

Table,

Spinner

} from "react-bootstrap";
import DashboardCharts from "../components/DashboardCharts";
function AdminDashboard(){

const [data,setData]=useState(null);

useEffect(()=>{

loadDashboard();

},[]);

const loadDashboard=async()=>{

const response=
await api.get("/admin/dashboard");

setData(response.data);

};

if(!data){

return(

<Container className="text-center mt-5">

<Spinner animation="border"/>

</Container>

);

}

return(

<Container className="mt-4">

<h2 className="mb-4">

Admin Dashboard

</h2>

<Row>

<Col md={4}>

<Card className="shadow">

<Card.Body>

<h5>Total Vendors</h5>

<h2>{data.totalVendors}</h2>

</Card.Body>

</Card>

</Col>

<Col md={4}>

<Card className="shadow">

<Card.Body>

<h5>Requirements</h5>

<h2>{data.totalRequirements}</h2>

</Card.Body>

</Card>

</Col>

<Col md={4}>

<Card className="shadow">

<Card.Body>

<h5>Invitations</h5>

<h2>{data.totalInvitations}</h2>

</Card.Body>

</Card>

</Col>

</Row>

<Row className="mt-4">

<Col md={6}>

<Card>

<Card.Body>

<h5>

Top Vendors

</h5>

<Table>

<thead>

<tr>

<th>Name</th>

<th>Rating</th>

</tr>

</thead>

<tbody>

{

data.topVendors.map(v=>(

<tr key={v._id}>

<td>{v.name}</td>

<td>{v.rating}</td>

</tr>

))

}

</tbody>

</Table>

</Card.Body>

</Card>

</Col>

<Col md={6}>

<Card>

<Card.Body>

<h5>

Recent Requirements

</h5>

<Table>

<thead>

<tr>

<th>Customer</th>

<th>Event</th>

</tr>

</thead>

<tbody>

{

data.recentRequirements.map(r=>(

<tr key={r._id}>

<td>{r.customerName}</td>

<td>{r.eventType}</td>

</tr>

))

}

</tbody>

</Table>

</Card.Body>

</Card>

</Col>

</Row>

<Row className="mt-5">

    <Col>

        <Card>

            <Card.Body>

                <h4>

                    Analytics

                </h4>

                <DashboardCharts

                    data={data}

                />

            </Card.Body>

        </Card>

    </Col>

</Row>
</Container>

);

}

export default AdminDashboard;