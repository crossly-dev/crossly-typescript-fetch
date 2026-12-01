import { exists } from '../../runtime.ts';
import { ListActionLogItemViewFailureCta, ListActionLogItemViewFailureCtaFromJSON, ListActionLogItemViewFailureCtaToJSON } from './ListActionLogItemViewFailureCta.ts';
export interface ListActionLogItemViewFailure {
	headline: string;
	advice?: string | null;
	cta?: ListActionLogItemViewFailureCta | null;
}
export function ListActionLogItemViewFailureFromJSON(json: any): ListActionLogItemViewFailure {
	return ListActionLogItemViewFailureFromJSONTyped(json, false);
}
export function ListActionLogItemViewFailureFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewFailure {
	if (json == null) return json;
	return {
		'headline': json['headline'],
		'advice': json['advice'] ?? undefined,
		'cta': !exists(json, 'cta') ? undefined : ListActionLogItemViewFailureCtaFromJSON(json['cta']),
	};
}
export function ListActionLogItemViewFailureToJSON(value?: ListActionLogItemViewFailure | null): any {
	if (value == null) return value;
	return {
		'headline': value.headline,
		'advice': value.advice,
		'cta': ListActionLogItemViewFailureCtaToJSON(value.cta),
	};
}
