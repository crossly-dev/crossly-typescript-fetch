export interface CreateSpatialPropertyDeedMaintenanceResponseData {
	requiresAction?: boolean;
	paymentId?: string;
	clientSecret?: string | null;
	paidThrough?: string;
	status?: CreateSpatialPropertyDeedMaintenanceResponseDataStatusEnum;
	paidCents?: number;
}
export enum CreateSpatialPropertyDeedMaintenanceResponseDataStatusEnum {
	Active = 'active',
	Grace = 'grace',
	Delinquent = 'delinquent',
	Foreclosed = 'foreclosed'
}
export function CreateSpatialPropertyDeedMaintenanceResponseDataFromJSON(json: any): CreateSpatialPropertyDeedMaintenanceResponseData {
	return CreateSpatialPropertyDeedMaintenanceResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialPropertyDeedMaintenanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedMaintenanceResponseData {
	if (json == null) return json;
	return {
		'requiresAction': json['requiresAction'] ?? undefined,
		'paymentId': json['paymentId'] ?? undefined,
		'clientSecret': json['clientSecret'] ?? undefined,
		'paidThrough': json['paidThrough'] ?? undefined,
		'status': json['status'] ?? undefined,
		'paidCents': json['paidCents'] ?? undefined,
	};
}
export function CreateSpatialPropertyDeedMaintenanceResponseDataToJSON(value?: CreateSpatialPropertyDeedMaintenanceResponseData | null): any {
	if (value == null) return value;
	return {
		'requiresAction': value.requiresAction,
		'paymentId': value.paymentId,
		'clientSecret': value.clientSecret,
		'paidThrough': value.paidThrough,
		'status': value.status,
		'paidCents': value.paidCents,
	};
}
