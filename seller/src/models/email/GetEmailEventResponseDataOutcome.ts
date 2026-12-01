import { exists } from '../../runtime.ts';
import { GetEmailEventResponseDataOutcomeRef, GetEmailEventResponseDataOutcomeRefFromJSON, GetEmailEventResponseDataOutcomeRefToJSON } from './GetEmailEventResponseDataOutcomeRef.ts';
export interface GetEmailEventResponseDataOutcome {
	kind: GetEmailEventResponseDataOutcomeKindEnum;
	label: string;
	reason?: string | null;
	ref?: GetEmailEventResponseDataOutcomeRef | null;
}
export enum GetEmailEventResponseDataOutcomeKindEnum {
	Dismissed = 'dismissed',
	Failed = 'failed',
	Matched = 'matched',
	Acted = 'acted',
	Ignored = 'ignored',
	Waiting = 'waiting',
	ToldYou = 'told_you',
	Logged = 'logged',
	NotRecognised = 'not_recognised',
	Processing = 'processing'
}
export function GetEmailEventResponseDataOutcomeFromJSON(json: any): GetEmailEventResponseDataOutcome {
	return GetEmailEventResponseDataOutcomeFromJSONTyped(json, false);
}
export function GetEmailEventResponseDataOutcomeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponseDataOutcome {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'label': json['label'],
		'reason': json['reason'] ?? undefined,
		'ref': !exists(json, 'ref') ? undefined : GetEmailEventResponseDataOutcomeRefFromJSON(json['ref']),
	};
}
export function GetEmailEventResponseDataOutcomeToJSON(value?: GetEmailEventResponseDataOutcome | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'label': value.label,
		'reason': value.reason,
		'ref': GetEmailEventResponseDataOutcomeRefToJSON(value.ref),
	};
}
