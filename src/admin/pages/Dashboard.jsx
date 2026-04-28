import React from "react";

import Footer from "../../components/Footer";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import HighchartsReact from "highcharts-react-official";
import Highcharts from 'highcharts'

function Dashboard() {
const highcharts = () => {
  Highcharts.chart('container', {
    chart: {
      type: 'column'
    },
    title: {
      text: 'Corn vs wheat estimated production for 2023'
    },
    subtitle: {
      text:
        'Source: <a target="_blank" ' +
        'href="https://www.indexmundi.com/agriculture/?commodity=corn">indexmundi</a>'
    },
    xAxis: {
      categories: ['USA', 'China', 'Brazil', 'EU', 'Argentina', 'India'],
      crosshair: true,
      accessibility: {
        description: 'Countries'
      }
    },
    yAxis: {
      min: 0,
      title: {
        text: '1000 metric tons (MT)'
      }
    },
    tooltip: {
      valueSuffix: ' (1000 MT)'
    },
    plotOptions: {
      column: {
        pointPadding: 0.2,
        borderWidth: 0
      }
    },
    series: [
      {
        name: 'Corn',
        data: [387749, 280000, 129000, 64300, 54000, 34300]
      },
      {
        name: 'Wheat',
        data: [45321, 140000, 10000, 140500, 19500, 113500]
      }
    ]
  });
};

const piechart =()=>{
  Highcharts.chart('container', {
    chart: {
        type: 'pie',
        zooming: {
            type: 'xy'
        },
        panning: {
            enabled: true,
            type: 'xy'
        },
        panKey: 'shift'
    },
    title: {
        text: 'Egg Yolk Composition'
    },
    tooltip: {
        valueSuffix: '%'
    },
    subtitle: {
        text:
        'Source:<a href="https://www.mdpi.com/2072-6643/11/3/684/htm" target="_default">MDPI</a>'
    },
    plotOptions: {
        pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: [{
                enabled: true,
                distance: 20
            }, {
                enabled: true,
                distance: -40,
                format: '{point.percentage:.1f}%',
                style: {
                    fontSize: '1.2em',
                    textOutline: 'none',
                    opacity: 0.7
                },
                filter: {
                    operator: '>',
                    property: 'percentage',
                    value: 10
                }
            }]
        }
    },
    series: [
        {
            name: 'Percentage',
            colorByPoint: true,
            data: [
                {
                    name: 'Water',
                    y: 55.02
                },
                {
                    name: 'Fat',
                    sliced: true,
                    selected: true,
                    y: 26.71
                },
                {
                    name: 'Carbohydrates',
                    y: 1.09
                },
                {
                    name: 'Protein',
                    y: 15.5
                },
                {
                    name: 'Ash',
                    y: 1.68
                }
            ]
        }
    ]
});
}
  
  

  return (
    <>
      <AdminHeader />
      <div className="min-h[60vh] md:grid grid-cols-4">
        <div className="col-span-1">
          <AdminSidebar />
        </div>
        <div className="col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5">
            <div className="w-full  bg-violet-600 py-10 text-white rounded-xl shadow">
              <h1 className="text-xl justify-center flex gap-3 items-center">
                Total number of books
              </h1>
              <h1 className="text-xl justify-center flex gap-3 items-center">
                100+
              </h1>
            </div>
            <div className="w-full  bg-green-600 py-10 text-white rounded-xl shadow">
              <h1 className="text-xl justify-center flex gap-3 items-center">
                Total number of users
              </h1>
              <h1 className="text-xl justify-center flex gap-3 items-center">
                100+
              </h1>
            </div>
            <div className="w-full  bg-red-600 py-10 text-white rounded-xl shadow">
              <h1 className="text-xl justify-center flex gap-3 items-center">
                Total number of employees
              </h1>
              <h1 className="text-xl justify-center flex gap-3 items-center">
                100+
              </h1>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Dashboard;
