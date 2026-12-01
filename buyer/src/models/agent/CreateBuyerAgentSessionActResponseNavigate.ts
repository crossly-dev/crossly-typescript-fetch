/** "Take me to …": the page the client opens now. */
export interface CreateBuyerAgentSessionActResponseNavigate {
	href: string;
	label: string;
}
export function CreateBuyerAgentSessionActResponseNavigateFromJSON(json: any): CreateBuyerAgentSessionActResponseNavigate {
	return CreateBuyerAgentSessionActResponseNavigateFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionActResponseNavigateFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponseNavigate {
	if (json == null) return json;
	return {
		'href': json['href'],
		'label': json['label'],
	};
}
export function CreateBuyerAgentSessionActResponseNavigateToJSON(value?: CreateBuyerAgentSessionActResponseNavigate | null): any {
	if (value == null) return value;
	return {
		'href': value.href,
		'label': value.label,
	};
}
