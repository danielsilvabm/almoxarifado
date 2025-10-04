// src/pages/Relatorios/Relatorios.jsx
import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import { CSVLink } from "react-csv";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Relatorios.css";

export default function Relatorios() {
  // Dados de exemplo
  const [consumo, setConsumo] = useState([
    { mes: "Jan", consumo: 120, perdas: 10, devolucoes: 5 },
    { mes: "Fev", consumo: 150, perdas: 8, devolucoes: 6 },
    { mes: "Mar", consumo: 100, perdas: 5, devolucoes: 2 },
    { mes: "Abr", consumo: 180, perdas: 12, devolucoes: 7 },
  ]);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Relatório de Estoque", 14, 20);
    doc.autoTable({
      head: [["Mês", "Consumo", "Perdas", "Devoluções"]],
      body: consumo.map((row) => [row.mes, row.consumo, row.perdas, row.devolucoes]),
      startY: 30,
    });
    doc.save("relatorio.pdf");
  };

  return (
    <div className="relatorios-container">
      <h2>Relatórios de Estoque</h2>

      <div className="graficos">
        <div className="grafico">
          <h3>Consumo por Período</h3>
          <LineChart
            width={500}
            height={300}
            data={consumo}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="consumo" stroke="#2563eb" />
          </LineChart>
        </div>

        <div className="grafico">
          <h3>Perdas e Devoluções</h3>
          <BarChart
            width={500}
            height={300}
            data={consumo}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="perdas" fill="#ef4444" />
            <Bar dataKey="devolucoes" fill="#f59e0b" />
          </BarChart>
        </div>
      </div>

      <div className="export-buttons">
        <button onClick={exportPDF}>Exportar PDF</button>
        <CSVLink data={consumo} filename={"relatorio.csv"}>
          <button>Exportar CSV</button>
        </CSVLink>
      </div>
    </div>
  );
}
