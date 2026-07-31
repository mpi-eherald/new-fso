import { MONTH_NAMES } from "../services/MONTH_NAMES"
import { getMonthForWeek } from '../utils'

const WeeklyShipments = ({ weeklyShipments, month }) => {
  return (
    <div className="main-container">
      <h3>{MONTH_NAMES[month]}</h3>
      {
        weeklyShipments
        .filter(([weekNum,]) => getMonthForWeek(weekNum) === Number(month))
          .map(([weekNum, totals]) => (
            <div className="shipments-container" key={weekNum}>
              <div>
                <strong>Week #{weekNum}</strong>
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

export default WeeklyShipments