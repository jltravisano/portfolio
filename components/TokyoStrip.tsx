"use client";

import { useSyncExternalStore } from "react";

// Tokyo's clock as 24-hour "HH:MM", whatever time zone the visitor is in.
const clock = new Intl.DateTimeFormat("en-GB", {
	timeZone: "Asia/Tokyo",
	hour: "2-digit",
	minute: "2-digit",
	hourCycle: "h23",
});

// Look at the clock every second. React only re-renders when the text changes, so once a minute.
function subscribe(onChange: () => void) {
	const timer = setInterval(onChange, 1000);
	return () => clearInterval(timer);
}
const getTime = () => clock.format(new Date());
// The page is built ahead of time, so the server can't know the time (null).
const getServerTime = () => null;

export default function TokyoStrip({
	now,
	status,
}: {
	now: string;
	status: string;
}) {
	const time = useSyncExternalStore(subscribe, getTime, getServerTime);

	return (
		<p className="flex flex-wrap items-center gap-x-2 font-mono text-[13px] text-ink-muted">
			<span aria-hidden="true" className="size-2 rounded-full bg-success" />
			{now} {time ?? "--:--"}
			<span aria-hidden="true">·</span>
			{status}
		</p>
	);
}
