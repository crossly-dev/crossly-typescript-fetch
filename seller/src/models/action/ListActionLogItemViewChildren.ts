export interface ListActionLogItemViewChildren {
	count: number;
	sample: Array<{ [key: string]: any; }>;
	href?: string | null;
}
export function ListActionLogItemViewChildrenFromJSON(json: any): ListActionLogItemViewChildren {
	return ListActionLogItemViewChildrenFromJSONTyped(json, false);
}
export function ListActionLogItemViewChildrenFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewChildren {
	if (json == null) return json;
	return {
		'count': json['count'],
		'sample': json['sample'],
		'href': json['href'] ?? undefined,
	};
}
export function ListActionLogItemViewChildrenToJSON(value?: ListActionLogItemViewChildren | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'sample': value.sample,
		'href': value.href,
	};
}
