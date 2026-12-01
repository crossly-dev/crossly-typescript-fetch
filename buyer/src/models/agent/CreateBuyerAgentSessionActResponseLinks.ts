export interface CreateBuyerAgentSessionActResponseLinks {
	label: string;
	href: string;
}
export function CreateBuyerAgentSessionActResponseLinksFromJSON(json: any): CreateBuyerAgentSessionActResponseLinks {
	return CreateBuyerAgentSessionActResponseLinksFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionActResponseLinksFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponseLinks {
	if (json == null) return json;
	return {
		'label': json['label'],
		'href': json['href'],
	};
}
export function CreateBuyerAgentSessionActResponseLinksToJSON(value?: CreateBuyerAgentSessionActResponseLinks | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'href': value.href,
	};
}
