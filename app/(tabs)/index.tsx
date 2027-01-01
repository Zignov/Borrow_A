import ToolList from '../../components/tool-list';
import { getTools } from '../../data/tools';

export default function Explore() {
    return <ToolList title="Raziskuj" getTools={getTools} />;
}
