import { createRoot } from "react-dom/client";
import Bike from "./Bike";

const App = () => {
    return (
        <div>
            <Bike cc="200" description="The 200cc all new duke"/>
            <Bike cc="250" description="The 250cc all new duke" />
            <Bike cc="390" description="The 390cc all new duke" />
        </div>
    );
}

const container = document.getElementById("root") as HTMLElement;
const root = createRoot(container);
root.render(<App />);