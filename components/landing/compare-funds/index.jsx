"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utills";
import FundDashboard from "./AllDataFunds";
import FundComparisonChart from "./chartData";

export default function FundComparison({
  compareFunds,
  chartData,
  allData,
  selectedFundsNames,
}) {
  // Table state
  console.log(compareFunds);
  const [entriesPerPage, setEntriesPerPage] = useState("20");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });

  // Filter funds based on search term
  const filteredFunds = compareFunds.filter((fund) =>
    fund.fundName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort funds based on sort config
  const sortedFunds = [...filteredFunds].sort((a, b) => {
    if (!sortConfig.key) return 0;

    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === "ascending" ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === "ascending" ? 1 : -1;
    }
    return 0;
  });

  // Calculate pagination
  const totalPages = Math.ceil(
    sortedFunds.length / Number.parseInt(entriesPerPage)
  );
  const startIndex = (currentPage - 1) * Number.parseInt(entriesPerPage);
  const endIndex = startIndex + Number.parseInt(entriesPerPage);
  const currentFunds = sortedFunds.slice(startIndex, endIndex);

  // Handle sorting
  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="space-y-8">
      {/* Fund Comparison Table */}
      <div className="bg-white p-6 rounded-md border">
        <h2 className="text-xl font-bold mb-4">Compare Funds</h2>

        <div className="flex flex-col md:flex-row justify-between mb-4">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span>Show</span>
            <Select value={entriesPerPage} onValueChange={setEntriesPerPage}>
              <SelectTrigger className="w-[80px]">
                <SelectValue placeholder="20" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
            <span>entries</span>
          </div>

          <div className="flex items-center space-x-2">
            <span>Search:</span>
            <Input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-800 text-white">
                <TableHead
                  className="cursor-pointer"
                  onClick={() => requestSort("_id")}
                >
                  Sr. No.{" "}
                  {sortConfig.key === "_id" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer"
                  onClick={() => requestSort("fundName")}
                >
                  Scheme Name{" "}
                  {sortConfig.key === "fundName" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer text-right"
                  onClick={() => requestSort("investmentAmount")}
                >
                  Invested{" "}
                  {sortConfig.key === "investmentAmount" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer"
                  onClick={() => requestSort("investmentDate")}
                >
                  Investment Date{" "}
                  {sortConfig.key === "investmentDate" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer text-right"
                  onClick={() => requestSort("investmentNav")}
                >
                  Buy NAV{" "}
                  {sortConfig.key === "investmentNav" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer text-right"
                  onClick={() => requestSort("investmentUnit")}
                >
                  Buy Units{" "}
                  {sortConfig.key === "investmentUnit" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer"
                  onClick={() => requestSort("maturityDate")}
                >
                  Maturity Date{" "}
                  {sortConfig.key === "maturityDate" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer text-right"
                  onClick={() => requestSort("maturityNav")}
                >
                  Rate @ Maturity{" "}
                  {sortConfig.key === "maturityNav" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer text-right"
                  onClick={() => requestSort("maturityValue")}
                >
                  Maturity Value{" "}
                  {sortConfig.key === "maturityValue" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer text-right"
                  onClick={() => requestSort("absReturn")}
                >
                  Abs. Rtn(%){" "}
                  {sortConfig.key === "absReturn" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
                <TableHead
                  className="cursor-pointer text-right"
                  onClick={() => requestSort("cagr")}
                >
                  XIRR (%){" "}
                  {sortConfig.key === "cagr" &&
                    (sortConfig.direction === "ascending" ? "↑" : "↓")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentFunds.map((fund, index) => (
                <TableRow
                  key={index}
                  className={index % 2 === 0 ? "bg-gray-100" : ""}
                >
                  <TableCell>{startIndex + index + 1}</TableCell>
                  <TableCell>{fund.fundName}</TableCell>
                  <TableCell className="text-right">
                    {fund.investmentAmount.toFixed(2)}
                  </TableCell>
                  <TableCell>{fund.investmentDate}</TableCell>
                  <TableCell className="text-right">
                    {fund.investmentNav.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    {fund.investmentUnit.toFixed(2)}
                  </TableCell>
                  <TableCell>{fund.maturityDate}</TableCell>
                  <TableCell className="text-right">
                    {fund.maturityNav.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    {fund.maturityValue.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    {fund.absReturn.toFixed(2)}%
                  </TableCell>
                  <TableCell className="text-right">{fund.cagr}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-4">
          <div>
            Showing {startIndex + 1} to {Math.min(endIndex, sortedFunds.length)}{" "}
            of {sortedFunds.length} entries
          </div>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Button
              variant="outline"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                className={cn(
                  "w-10 h-10 p-0",
                  currentPage === page && "bg-slate-800"
                )}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}

            <Button
              variant="outline"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      {/* Fund Graph Section */}
      <div className="bg-white p-6 rounded-md border">
        <FundComparisonChart chartData={chartData} />
        {/* <FundDashboard allData={allData}  selectedFundsNames={selectedFundsNames}/> */}
      </div>
      <div className="bg-white p-6 rounded-md border">
        {/* <FundComparisonChart chartData={chartData}/> */}
        <FundDashboard
          allData={allData}
          selectedFundsNames={selectedFundsNames}
        />
      </div>
    </div>
  );
}
