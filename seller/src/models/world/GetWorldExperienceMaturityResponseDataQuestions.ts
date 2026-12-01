export interface GetWorldExperienceMaturityResponseDataQuestions {
	key: GetWorldExperienceMaturityResponseDataQuestionsKeyEnum;
	label: string;
	/** IARC descriptor group the question belongs to. */
	group: GetWorldExperienceMaturityResponseDataQuestionsGroupEnum;
	choices?: Array<{ [key: string]: any; }> | null;
}
export enum GetWorldExperienceMaturityResponseDataQuestionsKeyEnum {
	Language = 'language',
	Purchases = 'purchases',
	Violence = 'violence',
	Blood = 'blood',
	Fear = 'fear',
	CrudeHumour = 'crudeHumour',
	Romance = 'romance',
	Nudity = 'nudity',
	Substances = 'substances',
	SimulatedGambling = 'simulatedGambling',
	RealMoneyGambling = 'realMoneyGambling',
	UserInteraction = 'userInteraction',
	RandomItems = 'randomItems'
}/**
*/
export enum GetWorldExperienceMaturityResponseDataQuestionsGroupEnum {
	Never = 'never',
	Content = 'content',
	Interactive = 'interactive'
}
export function GetWorldExperienceMaturityResponseDataQuestionsFromJSON(json: any): GetWorldExperienceMaturityResponseDataQuestions {
	return GetWorldExperienceMaturityResponseDataQuestionsFromJSONTyped(json, false);
}
export function GetWorldExperienceMaturityResponseDataQuestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMaturityResponseDataQuestions {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'group': json['group'],
		'choices': json['choices'] ?? undefined,
	};
}
export function GetWorldExperienceMaturityResponseDataQuestionsToJSON(value?: GetWorldExperienceMaturityResponseDataQuestions | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'group': value.group,
		'choices': value.choices,
	};
}
