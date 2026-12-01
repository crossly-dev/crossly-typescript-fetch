export interface ListDiscountSalesItemWorkflow {
	id: string;
	name: string;
	active: boolean;
}
export function ListDiscountSalesItemWorkflowFromJSON(json: any): ListDiscountSalesItemWorkflow {
	return ListDiscountSalesItemWorkflowFromJSONTyped(json, false);
}
export function ListDiscountSalesItemWorkflowFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountSalesItemWorkflow {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'active': json['active'],
	};
}
export function ListDiscountSalesItemWorkflowToJSON(value?: ListDiscountSalesItemWorkflow | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'active': value.active,
	};
}
