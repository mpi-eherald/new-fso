import { totalShipments } from "../utils"

const TotalShipments = ({ shipments }) => {
  return (
    <>
      <div>
        Total number of shipments: { shipments.length }
      </div>
      <div>
        Total weight of shipments: { totalShipments(shipments, "weightOfParts") } tons
      </div>
    </>
  )
}

export default TotalShipments