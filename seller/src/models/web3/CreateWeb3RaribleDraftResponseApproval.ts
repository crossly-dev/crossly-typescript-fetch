export interface CreateWeb3RaribleDraftResponseApproval {
	operator: string;
	approved: boolean;
}
export function CreateWeb3RaribleDraftResponseApprovalFromJSON(json: any): CreateWeb3RaribleDraftResponseApproval {
	return CreateWeb3RaribleDraftResponseApprovalFromJSONTyped(json, false);
}
export function CreateWeb3RaribleDraftResponseApprovalFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftResponseApproval {
	if (json == null) return json;
	return {
		'operator': json['operator'],
		'approved': json['approved'],
	};
}
export function CreateWeb3RaribleDraftResponseApprovalToJSON(value?: CreateWeb3RaribleDraftResponseApproval | null): any {
	if (value == null) return value;
	return {
		'operator': value.operator,
		'approved': value.approved,
	};
}
