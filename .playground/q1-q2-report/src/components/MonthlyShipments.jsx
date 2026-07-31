const MonthlyShipments = ({ monthlyShipments, onClick, quarter }) => {
  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August','September', 'October', 'November', 'December'
  ]

  const QUARTERS = [0, 3, 6, 9, 12]

  return (
    <div className="main-container">
      {
        monthlyShipments
          .slice(QUARTERS[quarter - 1], QUARTERS[quarter])
          .map(([monthNum, totals]) => (
            <div className="shipments-container" key={monthNum} onClick={ () => onClick(monthNum) }>
              <div>
                <strong>{MONTH_NAMES[monthNum]}</strong>
              </div>
              <div>
                {totals.totalShipments} shipments | {Math.round(totals.totalWeight).toLocaleString()} tons
              </div>
            </div>
          ))
      }
    </div>
  )
}

export default MonthlyShipments