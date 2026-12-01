import { ListWorldStaffApplicantsItemApplicant, ListWorldStaffApplicantsItemApplicantFromJSON, ListWorldStaffApplicantsItemApplicantToJSON } from './ListWorldStaffApplicantsItemApplicant.ts';
import { ListWorldStaffApplicantsItemPosting, ListWorldStaffApplicantsItemPostingFromJSON, ListWorldStaffApplicantsItemPostingToJSON } from './ListWorldStaffApplicantsItemPosting.ts';
export interface ListWorldStaffApplicantsItem {
	id: string;
	status: string;
	note?: string | null;
	appliedAt: string;
	decidedVia?: string | null;
	posting: ListWorldStaffApplicantsItemPosting;
	applicant: ListWorldStaffApplicantsItemApplicant;
}
export function ListWorldStaffApplicantsItemFromJSON(json: any): ListWorldStaffApplicantsItem {
	return ListWorldStaffApplicantsItemFromJSONTyped(json, false);
}
export function ListWorldStaffApplicantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffApplicantsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'appliedAt': json['appliedAt'],
		'decidedVia': json['decidedVia'] ?? undefined,
		'posting': ListWorldStaffApplicantsItemPostingFromJSON(json['posting']),
		'applicant': ListWorldStaffApplicantsItemApplicantFromJSON(json['applicant']),
	};
}
export function ListWorldStaffApplicantsItemToJSON(value?: ListWorldStaffApplicantsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'note': value.note,
		'appliedAt': value.appliedAt,
		'decidedVia': value.decidedVia,
		'posting': ListWorldStaffApplicantsItemPostingToJSON(value.posting),
		'applicant': ListWorldStaffApplicantsItemApplicantToJSON(value.applicant),
	};
}
