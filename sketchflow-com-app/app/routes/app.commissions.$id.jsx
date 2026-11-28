import OrderDetails from "../components/OrderDetails"
import Timeline from "../components/Timeline"
import CommisionStage from "../components/CommisionStage"

export default function CommissionTimeline() {
    return (
        <s-page>
            <Timeline />
            <OrderDetails />
            <CommisionStage />
        </s-page>
    )
}