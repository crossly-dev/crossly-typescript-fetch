export interface ListListingIssuesItemFix {
	verb: ListListingIssuesItemFixVerbEnum;
	label: string;
}
export enum ListListingIssuesItemFixVerbEnum {
	Delist = 'delist',
	PushQuantity = 'push_quantity',
	ApplyPrice = 'apply_price',
	AddSku = 'add_sku',
	RetryPublish = 'retry_publish',
	CheckStatus = 'check_status',
	LinkInventory = 'link_inventory'
}
export function ListListingIssuesItemFixFromJSON(json: any): ListListingIssuesItemFix {
	return ListListingIssuesItemFixFromJSONTyped(json, false);
}
export function ListListingIssuesItemFixFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingIssuesItemFix {
	if (json == null) return json;
	return {
		'verb': json['verb'],
		'label': json['label'],
	};
}
export function ListListingIssuesItemFixToJSON(value?: ListListingIssuesItemFix | null): any {
	if (value == null) return value;
	return {
		'verb': value.verb,
		'label': value.label,
	};
}
