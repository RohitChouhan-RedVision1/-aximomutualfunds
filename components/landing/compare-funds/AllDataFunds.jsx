"use client";

// import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// import { Button } from "@/components/ui/button";
// import {
//   Area,
//   AreaChart,
//   CartesianGrid,
//   Legend,
//   ResponsiveContainer,
//   Tooltip,
//   XAxis,
//   YAxis,
// } from "@/components/ui/chart";
// import { ChartContainer } from "@/components/ui/chart";

// Mock data for the funds
const fundData = [
  {
    name: "AdityaBSL CRSLIB60:40SDL+AAAPSUApr2025Idx- Reg (G)",
    color: "#0066FF",
    latestNAV: "11.76",
    fundManager: "Mohit Sharma",
    last1Month: "0.49",
    last3Month: "1.6",
    last6Month: "3.36",
    last1Year: "7.1",
    last3Year: "N/A",
    last5Year: "N/A",
    si: "5.65",
    inceptionDate: "25-03-2022",
    corpus: "163.86 Crores",
    schCategory: "Debt - Index Funds or ETFs",
  },
  {
    name: "AdityaBSLCRSLIB60:40SDLPIsAAAPSUApr2026Idx-Reg (G)",
    color: "#8B5A00",
    latestNAV: "11.65",
    fundManager: "Bhupesh Bameta, Sanjay Godambe",
    last1Month: "0.5",
    last3Month: "1.61",
    last6Month: "3.43",
    last1Year: "7.27",
    last3Year: "N/A",
    last5Year: "N/A",
    si: "6.91",
    inceptionDate: "24-11-2022",
    corpus: "53.2 Crores",
    schCategory: "Debt - Index Funds or ETFs",
  },
  {
    name: "AdityaBSL CRSLIB60:40SDL+AAAPSUApr2027Idx- Reg (G)",
    color: "#008080",
    latestNAV: "11.82",
    fundManager: "Mohit Sharma",
    last1Month: "0.47",
    last3Month: "1.63",
    last6Month: "3.57",
    last1Year: "7.64",
    last3Year: "N/A",
    last5Year: "N/A",
    si: "5.83",
    inceptionDate: "25-03-2022",
    corpus: "1680.94 Crores",
    schCategory: "Debt - Medium to Long Duration",
  },
];

// // Generate chart data
// const generateChartData = (startDate = new Date("2024-05-01"), days = 200) => {
//   const data = [];
//   const baseValue = 10000;

//   // Create data points for each fund
//   for (let i = 0; i < days; i++) {
//     const date = new Date(startDate);
//     date.setDate(date.getDate() + i);

//     // Format date as "MMM DD" (e.g., "May 13")
//     const formattedDate = date.toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//     });

//     const dataPoint = {
//       date: formattedDate,
//       fullDate: date,
//       // Generate slightly different values for each fund
//       [fundData[0].name]: baseValue + Math.floor(i * 7.5) + Math.random() * 20,
//       [fundData[1].name]: baseValue + Math.floor(i * 7.3) + Math.random() * 25,
//       [fundData[2].name]: baseValue + Math.floor(i * 7.7) + Math.random() * 15,
//     };

//     data.push(dataPoint);
//   }

//   return data;
// };

// // Time range options
// const timeRanges = [
//   { label: "1m", days: 30 },
//   { label: "3m", days: 90 },
//   { label: "6m", days: 180 },
//   { label: "YTD", days: 0 }, // Special case, calculated separately
//   { label: "1y", days: 365 },
//   { label: "All", days: 0 }, // Special case, shows all data
// ];

export default function FundDashboard({allData,selectedFundsNames}) {
    console.log(selectedFundsNames)
//   const allData = generateChartData();
//   const [selectedRange, setSelectedRange] = useState("All");
//   const [chartData, setChartData] = useState(allData);

  // Function to filter data based on selected time range
//   const filterDataByRange = (range) => {
//     setSelectedRange(range);

//     if (range === "All") {
//       setChartData(allData);
//       return;
//     }

//     const selectedTimeRange = timeRanges.find((item) => item.label === range);

//     if (range === "YTD") {
//       // Filter data for Year-to-Date (from Jan 1 of current year)
//       const startOfYear = new Date(new Date().getFullYear(), 0, 1);
//       const filteredData = allData.filter((item) => new Date(item.fullDate) >= startOfYear);
//       setChartData(filteredData);
//       return;
//     }

//     // Filter data for other time ranges
//     const today = new Date();
//     const pastDate = new Date(today);
//     pastDate.setDate(today.getDate() - selectedTimeRange.days);

//     const filteredData = allData.filter((item) => new Date(item.fullDate) >= pastDate);
//     setChartData(filteredData);
//   };

  // Format large numbers with commas
//   const formatNumber = (num) => {
//     return Number.parseFloat(num).toLocaleString("en-IN");
//   };

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-center text-xl font-bold">Fund Graph</CardTitle>
        </CardHeader>
        <CardContent>

          <div className="h-[400px] w-full">
            
          </div>
        </CardContent>
      </Card> */}

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-800 text-white">
                <TableHead className="font-semibold">Scheme Details</TableHead>
                {selectedFundsNames.map((fund,index) => (
                  <TableHead key={index} className="font-semibold text-center">
                    {fund}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="bg-[#788594]">
                <TableCell className="font-medium">Latest NAV</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`nav-${index}`} className="text-center">
                    {fund.schemeDetails.latestNav}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-[#b4c0Db]">
                <TableCell className="font-medium">Fund Manager</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`manager-${index}`} className="text-center">
                    {fund.schemeDetails.fundManager}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">Last 1 Mon(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`1m-${index}`} className="text-center">
                    {fund?.schemeDetails?.last1Mon}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Last 3 Mon(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`3m-${index}`} className="text-center">
                    {fund?.schemeDetails?.last3Mon}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">Last 6 Mon(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`6m-${index}`} className="text-center">
                    {fund?.schemeDetails?.last6Mon}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Last 1 Year(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`1y-${index}`} className="text-center">
                    {fund.schemeDetails.last1Year}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">Last 3 Year(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`3y-${index}`} className="text-center">
                    {fund.schemeDetails.last3Year}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Last 5 Year(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`5y-${index}`} className="text-center">
                    {fund.schemeDetails.last5Year}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">SI(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`si-${index}`} className="text-center">
                    {fund.schemeDetails.si}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Inception Date</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`inception-${index}`} className="text-center">
                    {fund.schemeDetails.inceptionDate.split(",")[0]}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">Corpus</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`corpus-${index}`} className="text-center">
                    {fund.schemeDetails.corpus}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Sch. Category</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`category-${index}`} className="text-center">
                    {fund.schemeDetails.schCategory}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">SD(3Yr)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`Sd-${index}`} className="text-center">
                    {fund.schemeDetails && fund.schemeDetails.sd !== null ? fund.schemeDetails.sd : "N/A"}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Beta Ratio(3Yr)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`betaratio-${index}`} className="text-center">
                    {fund.schemeDetails && fund.schemeDetails.betaRatio !== null ? fund.schemeDetails.betaRatio : "N/A"}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">Sharpe Ratio(3Yr)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`SharpeRatio-${index}`} className="text-center">
                    {fund.schemeDetails && fund.schemeDetails.sharpeRatio !== null ? fund.schemeDetails.sharpeRatio: "N/A"}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Sch. BenchMark</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`SchBenchMark-${index}`} className="text-center">
                    {fund.schemeDetails.schBenchMark}
                  </TableCell>
                ))}
              </TableRow>


              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">Equity Holding(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`EquityHolding-${index}`} className="text-center">
                    {fund.schemeDetails.equityHolding}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Debt Holding(%)</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`DebtHolding-${index}`} className="text-center">
                    {fund.schemeDetails.debtHolding}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">Total Stock Holding</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`TotalStock-${index}`} className="text-center">
                    {fund.schemeDetails.totalStockHolding}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Total Debt Holding</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`TotalDebtHolding-${index}`} className="text-center">
                    {fund.schemeDetails.totalDebtHolding}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-200">
                <TableCell className="font-medium bg-[#D2D2D2]">Assets in top 10 Holding</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`Assets-${index}`} className="text-center">
                    {fund.schemeDetails.assetsInTop10Holding}
                  </TableCell>
                ))}
              </TableRow>

              <TableRow className="bg-slate-100">
                <TableCell className="font-medium bg-[#D2D2D2]">Exit Load</TableCell>
                {allData.map((fund,index) => (
                  <TableCell key={`exitLoad-${index}`} className="text-center">
                    {fund.schemeDetails.exitLoad}
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
