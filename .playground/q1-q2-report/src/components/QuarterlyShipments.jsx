const QuarterlyShipments = ({ quarterlyShipments, onClick }) => {
  return (
    <div className="main-container">
      { 
        quarterlyShipments
          .map(
            ([quarterNum, totals]) => (
              <div className="shipments-container" key={quarterNum} onClick={ () => onClick(quarterNum) }>
                <div>
                  <strong>Quarter {Number(quarterNum)}</strong>
                </div>
                <div>
                  {totals.totalShipments} shipments | {Math.round(totals.totalWeight).toLocaleString()} tons
                </div>
              </div>
            )
          )
      }
    </div>
  )
}

export default QuarterlyShipments