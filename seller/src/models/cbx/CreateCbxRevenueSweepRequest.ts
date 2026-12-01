export interface CreateCbxRevenueSweepRequest {
	/** Cap the sweep. Omit to move everything accrued. */
	maxBaseUnits?: any | null;
	/** Report what would move without moving it. */
	dryRun?: boolean;
}
export function CreateCbxRevenueSweepRequestFromJSON(json: any): CreateCbxRevenueSweepRequest {
	return CreateCbxRevenueSweepRequestFromJSONTyped(json, false);
}
export function CreateCbxRevenueSweepRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRevenueSweepRequest {
	if (json == null) return json;
	return {
		'maxBaseUnits': json['maxBaseUnits'] ?? undefined,
		'dryRun': json['dryRun'] ?? undefined,
	};
}
export function CreateCbxRevenueSweepRequestToJSON(value?: CreateCbxRevenueSweepRequest | null): any {
	if (value == null) return value;
	return {
		'maxBaseUnits': value.maxBaseUnits,
		'dryRun': value.dryRun,
	};
}
