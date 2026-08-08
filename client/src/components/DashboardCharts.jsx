// import {
//     Chart as ChartJS,
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     ArcElement,
//     Tooltip,
//     Legend
// } from "chart.js";

// import { Bar, Pie } from "react-chartjs-2";

// ChartJS.register(
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     ArcElement,
//     Tooltip,
//     Legend
// );

// function DashboardCharts({ data }) {

//     const vendorChart = {

//         labels: data.topVendors.map(v => v.name),

//         datasets: [

//             {

//                 label: "Vendor Rating",

//                 data: data.topVendors.map(v => v.rating),

//                 backgroundColor: [

//                     "#0d6efd",

//                     "#198754",

//                     "#ffc107",

//                     "#dc3545",

//                     "#6f42c1"

//                 ]

//             }

//         ]

//     };

//     const invitationChart = {

//         labels: [

//             "Invitations",

//             "Remaining Vendors"

//         ],

//         datasets: [

//             {

//                 data: [

//                     data.totalInvitations,

//                     Math.max(
//                         data.totalVendors -
//                         data.totalInvitations,
//                         0
//                     )

//                 ],

//                 backgroundColor: [

//                     "#198754",

//                     "#dee2e6"

//                 ]

//             }

//         ]

//     };

//     return (

//         <>

//             <Bar data={vendorChart} />

//             <div className="mt-5">

//                 <Pie data={invitationChart} />

//             </div>

//         </>

//     );

// }

// export default DashboardCharts;
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

import Card from "react-bootstrap/Card";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
);

function DashboardCharts({ data }) {

    const vendorChart = {

        labels: data.topVendors.map(v => v.name),

        datasets: [
            {
                label: "Vendor Rating",

                data: data.topVendors.map(v => v.rating),

                backgroundColor: "#0d6efd"
            }
        ]

    };


    const invitationChart = {

        labels: [
            "Invitations Sent",
            "Available Vendors"
        ],

        datasets: [
            {
                data: [
                    data.totalInvitations,
                    Math.max(
                        data.totalVendors - data.totalInvitations,
                        0
                    )
                ],

                backgroundColor: [
                    "#198754",
                    "#dee2e6"
                ]
            }
        ]

    };


    const chartOptions = {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {

                position: "bottom"

            }

        }

    };


    return (

        <>

            <Card className="mb-4">

                <Card.Body>

                    <h5 className="mb-3">
                        Vendor Rating Analysis
                    </h5>

                    <div
                        style={{
                            height: "300px"
                        }}
                    >

                        <Bar

                            data={vendorChart}

                            options={chartOptions}

                        />

                    </div>

                </Card.Body>

            </Card>


            <Card>

                <Card.Body>

                    <h5 className="mb-3">
                        Invitation Overview
                    </h5>

                    <div
                        style={{
                            height: "300px"
                        }}
                    >

                        <Pie

                            data={invitationChart}

                            options={chartOptions}

                        />

                    </div>

                </Card.Body>

            </Card>

        </>

    );

}

export default DashboardCharts;