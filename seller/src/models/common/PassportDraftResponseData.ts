import { exists } from '../../runtime.ts';
import { ListPassportsItem, ListPassportsItemFromJSON, ListPassportsItemToJSON } from '../passport/ListPassportsItem.ts';
import { PassportDraftResponseDataSkipped, PassportDraftResponseDataSkippedFromJSON, PassportDraftResponseDataSkippedToJSON } from './PassportDraftResponseDataSkipped.ts';
export interface PassportDraftResponseData {
	id: string;
	step: PassportDraftResponseDataStepEnum;
	template?: string | null;
	activatedAt?: string | null;
	createdAt: string;
	passports: Array<ListPassportsItem>;
	skipped?: Array<PassportDraftResponseDataSkipped> | null;
}
export enum PassportDraftResponseDataStepEnum {
	Items = 'items',
	Details = 'details',
	Review = 'review',
	Capture = 'capture',
	Attach = 'attach'
}
export function PassportDraftResponseDataFromJSON(json: any): PassportDraftResponseData {
	return PassportDraftResponseDataFromJSONTyped(json, false);
}
export function PassportDraftResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportDraftResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'step': json['step'],
		'template': json['template'] ?? undefined,
		'activatedAt': json['activatedAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'passports': ((json['passports'] as Array<any>).map(ListPassportsItemFromJSON)),
		'skipped': !exists(json, 'skipped') ? undefined : (json['skipped'] === null ? null : (json['skipped'] as Array<any>).map(PassportDraftResponseDataSkippedFromJSON)),
	};
}
export function PassportDraftResponseDataToJSON(value?: PassportDraftResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'step': value.step,
		'template': value.template,
		'activatedAt': value.activatedAt,
		'createdAt': value.createdAt,
		'passports': ((value.passports as Array<any>).map(ListPassportsItemToJSON)),
		'skipped': value.skipped === undefined ? undefined : (value.skipped === null ? null : (value.skipped as Array<any>).map(PassportDraftResponseDataSkippedToJSON)),
	};
}
