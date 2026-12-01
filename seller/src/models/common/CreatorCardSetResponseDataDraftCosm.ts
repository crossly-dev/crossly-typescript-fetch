import { exists } from '../../runtime.ts';
import { CreatorCardSetResponseDataDraftCosmSingles, CreatorCardSetResponseDataDraftCosmSinglesFromJSON, CreatorCardSetResponseDataDraftCosmSinglesToJSON } from './CreatorCardSetResponseDataDraftCosmSingles.ts';
import { CreatorCardSetResponseDataDraftCosmSupply, CreatorCardSetResponseDataDraftCosmSupplyFromJSON, CreatorCardSetResponseDataDraftCosmSupplyToJSON } from './CreatorCardSetResponseDataDraftCosmSupply.ts';
export interface CreatorCardSetResponseDataDraftCosm {
	pack: number;
	singles: CreatorCardSetResponseDataDraftCosmSingles;
	supply?: CreatorCardSetResponseDataDraftCosmSupply | null;
}
export function CreatorCardSetResponseDataDraftCosmFromJSON(json: any): CreatorCardSetResponseDataDraftCosm {
	return CreatorCardSetResponseDataDraftCosmFromJSONTyped(json, false);
}
export function CreatorCardSetResponseDataDraftCosmFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataDraftCosm {
	if (json == null) return json;
	return {
		'pack': json['pack'],
		'singles': CreatorCardSetResponseDataDraftCosmSinglesFromJSON(json['singles']),
		'supply': !exists(json, 'supply') ? undefined : CreatorCardSetResponseDataDraftCosmSupplyFromJSON(json['supply']),
	};
}
export function CreatorCardSetResponseDataDraftCosmToJSON(value?: CreatorCardSetResponseDataDraftCosm | null): any {
	if (value == null) return value;
	return {
		'pack': value.pack,
		'singles': CreatorCardSetResponseDataDraftCosmSinglesToJSON(value.singles),
		'supply': CreatorCardSetResponseDataDraftCosmSupplyToJSON(value.supply),
	};
}
