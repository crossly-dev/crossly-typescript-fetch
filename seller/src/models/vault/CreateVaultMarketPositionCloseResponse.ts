import { CreateVaultMarketPositionCloseResponseRows, CreateVaultMarketPositionCloseResponseRowsFromJSON, CreateVaultMarketPositionCloseResponseRowsToJSON } from './CreateVaultMarketPositionCloseResponseRows.ts';
export interface CreateVaultMarketPositionCloseResponse {
	positionId: string;
	/** The row's own order (null when only cut rows close, or the row waits on the custodian). */
	bidId?: string | null;
	askId?: string | null;
	matched: boolean;
	/** Units being closed. */
	units: number;
	/** One-unit rows cut off to close (multi-unit positions only): each waits on the custodian's split, then places ('refused': the custodian refused the split and the unit went back into the position). */
	rows: Array<CreateVaultMarketPositionCloseResponseRows>;
}
export function CreateVaultMarketPositionCloseResponseFromJSON(json: any): CreateVaultMarketPositionCloseResponse {
	return CreateVaultMarketPositionCloseResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPositionCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPositionCloseResponse {
	if (json == null) return json;
	return {
		'positionId': json['positionId'],
		'bidId': json['bidId'] ?? undefined,
		'askId': json['askId'] ?? undefined,
		'matched': json['matched'],
		'units': json['units'],
		'rows': ((json['rows'] as Array<any>).map(CreateVaultMarketPositionCloseResponseRowsFromJSON)),
	};
}
export function CreateVaultMarketPositionCloseResponseToJSON(value?: CreateVaultMarketPositionCloseResponse | null): any {
	if (value == null) return value;
	return {
		'positionId': value.positionId,
		'bidId': value.bidId,
		'askId': value.askId,
		'matched': value.matched,
		'units': value.units,
		'rows': ((value.rows as Array<any>).map(CreateVaultMarketPositionCloseResponseRowsToJSON)),
	};
}
