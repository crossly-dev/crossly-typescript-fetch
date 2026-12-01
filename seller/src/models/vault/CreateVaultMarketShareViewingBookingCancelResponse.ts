export interface CreateVaultMarketShareViewingBookingCancelResponse {
	id: string;
	status: CreateVaultMarketShareViewingBookingCancelResponseStatusEnum;
}
export enum CreateVaultMarketShareViewingBookingCancelResponseStatusEnum {
	Cancelled = 'cancelled',
	Booked = 'booked',
	Attended = 'attended',
	NoShow = 'no_show'
}
export function CreateVaultMarketShareViewingBookingCancelResponseFromJSON(json: any): CreateVaultMarketShareViewingBookingCancelResponse {
	return CreateVaultMarketShareViewingBookingCancelResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketShareViewingBookingCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareViewingBookingCancelResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
	};
}
export function CreateVaultMarketShareViewingBookingCancelResponseToJSON(value?: CreateVaultMarketShareViewingBookingCancelResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
	};
}
