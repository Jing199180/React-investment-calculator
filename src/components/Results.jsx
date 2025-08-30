import { calculateInvestmentResults, formatter } from "../util/investment";

export default function Results({ input }) {
  const annualData = calculateInvestmentResults(input);
  console.log(annualData);

  const initialInvestment =
    annualData[0].valueEndOfYear -
    annualData[0].interest -
    annualData[0].annualInvestment;

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {annualData.map((dataYear) => {
          const totalInterest =
            dataYear.valueEndOfYear -
            dataYear.annualInvestment * dataYear.year -
            initialInvestment;

          const totalAmountInvested = dataYear.valueEndOfYear - totalInterest;

          return (
            <tr>
              <td>{dataYear.year}</td>
              <td>{formatter.format(dataYear.valueEndOfYear)}</td>
              <td>{formatter.format(dataYear.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(totalAmountInvested)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
