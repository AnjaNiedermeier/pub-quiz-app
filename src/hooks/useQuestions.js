import { useState, useEffect } from "react";
import Papa from "papaparse";

/**
 * Custom hook to load and parse questions from CSV
 * @returns {{ questions: Array, loading: boolean, error: string|null }}
 */
export function useQuestions() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCsv = async () => {
      try {
        const response = await fetch("/data/questions.csv");
        const buffer = await response.arrayBuffer();
        // Anpassbar: 'windows-1252', 'latin1', 'iso-8859-1'
        const decoder = new TextDecoder("iso-8859-2");
        const csvText = decoder.decode(buffer);
        
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          delimiter: ";",
          complete: (results) => {
            const parsed = results.data.map((row, i) => ({
              id: i,
              category: row.category?.trim() || "Unknown",
              question: row.question?.trim() || "",
              type: row.type?.trim() || "free-text",
              options: row.options ? row.options.split(/[,;]/).map(o => o.trim()) : [],
              answer: row.answer?.trim() || "",
              multimedia: row.multimedia?.trim() || "",
            }));
            setQuestions(parsed);
            setLoading(false);
          },
          error: (err) => {
            setError(err.message);
            setLoading(false);
          }
        });
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCsv();
  }, []);

  return { questions, loading, error };
}
