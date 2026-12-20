// A row of small rounded tags. Project cards and Skills tiles both use it.
// role="list" because Safari's screen reader stops calling a list without bullets a list.
export default function TagList({ tags }: { tags: string[] }) {
	return (
		<ul role="list" className="flex flex-wrap gap-2">
			{tags.map((tag) => (
				<li
					key={tag}
					className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[13px]"
				>
					{tag}
				</li>
			))}
		</ul>
	);
}
