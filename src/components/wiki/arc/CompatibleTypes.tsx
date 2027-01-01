import Link from "@docusaurus/Link";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import { docId, matches, types, type Entry, type Kind } from "@site/docs/arc/data";

function RelatedList({ kind, entries }: { kind: Kind; entries: Entry[] }) {
    if (!entries.length) return <p>No built-in {kind} supplies this data.</p>;

    const list = (
        <ul style={{ columns: "14rem" }}>
            {entries.map((entry) => (
                <li key={entry.id} style={{ breakInside: "avoid" }}>
                    <Link to={`/projects/arc/${docId(kind, entry)}`}>{entry.title}</Link>
                </li>
            ))}
        </ul>
    );

    if (entries.length <= 8) return list;

    return (
        <details>
            <summary>Browse {entries.length} matching {kind}s</summary>
            {list}
        </details>
    );
}

export default function CompatibleTypes() {
    const { id } = useDoc().metadata;
    const kind = id.split("/")[1].replace(/_types$/, "") as Kind;
    const current = types[kind].find((entry) => docId(kind, entry) === id);
    if (!current) throw new Error(`Missing Arc reference entry for ${id}`);

    if (kind !== "action" && !current.requires && !current.events) {
        return (
            <p>
                Works across <Link to="/projects/arc/wiki/action_types">all action types</Link>.
                Check any nested conditions, targets and number providers for extra data requirements.
            </p>
        );
    }

    return (
        <>
            <p>
                These matches use the default targets and the data each event can supply.
                Some values depend on the situation, such as whether damage has an attacker.
            </p>
            {kind === "action" ? (
                <>
                    <RelatedList kind="condition" entries={types.condition.filter((entry) => matches(current, entry))} />
                    <RelatedList kind="reward" entries={types.reward.filter((entry) => matches(current, entry))} />
                </>
            ) : (
                <RelatedList kind="action" entries={types.action.filter((entry) => matches(entry, current))} />
            )}
        </>
    );
}
