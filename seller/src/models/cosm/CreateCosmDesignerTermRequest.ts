import { exists } from '../../runtime.ts';
import { CreateCosmDesignerTermRequestSplits, CreateCosmDesignerTermRequestSplitsFromJSON, CreateCosmDesignerTermRequestSplitsToJSON } from './CreateCosmDesignerTermRequestSplits.ts';
export interface CreateCosmDesignerTermRequest {
	subjectId: string;
	cosmeticId: string;
	resaleAllowed?: boolean;
	maxResaleBaseUnits?: string | null;
	minResaleBaseUnits?: string | null;
	secondaryRoyaltyBps?: number;
	splits?: Array<CreateCosmDesignerTermRequestSplits>;
}
export function CreateCosmDesignerTermRequestFromJSON(json: any): CreateCosmDesignerTermRequest {
	return CreateCosmDesignerTermRequestFromJSONTyped(json, false);
}
export function CreateCosmDesignerTermRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerTermRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'cosmeticId': json['cosmeticId'],
		'resaleAllowed': json['resaleAllowed'] ?? undefined,
		'maxResaleBaseUnits': json['maxResaleBaseUnits'] ?? undefined,
		'minResaleBaseUnits': json['minResaleBaseUnits'] ?? undefined,
		'secondaryRoyaltyBps': json['secondaryRoyaltyBps'] ?? undefined,
		'splits': !exists(json, 'splits') ? undefined : ((json['splits'] as Array<any>).map(CreateCosmDesignerTermRequestSplitsFromJSON)),
	};
}
export function CreateCosmDesignerTermRequestToJSON(value?: CreateCosmDesignerTermRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'cosmeticId': value.cosmeticId,
		'resaleAllowed': value.resaleAllowed,
		'maxResaleBaseUnits': value.maxResaleBaseUnits,
		'minResaleBaseUnits': value.minResaleBaseUnits,
		'secondaryRoyaltyBps': value.secondaryRoyaltyBps,
		'splits': value.splits === undefined ? undefined : ((value.splits as Array<any>).map(CreateCosmDesignerTermRequestSplitsToJSON)),
	};
}
