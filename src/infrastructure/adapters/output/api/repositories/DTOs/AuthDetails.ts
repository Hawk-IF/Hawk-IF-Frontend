export type GroupDetaislAuthDTO = {
  name: string;
};

type InstitutionDetailsAuthDTO = {
  name: string;
  acronym: string;
};

type CampusDetailsAuthDTO = {
  name: string;
  acronym: string;
  institution: InstitutionDetailsAuthDTO;
};

export type UserSimpleDetailsAuthDTO = {
  name: string;
  photo_url: string | null;
  groups: GroupDetaislAuthDTO[];
};

export type UserDetailsAuthDTO = UserSimpleDetailsAuthDTO & {
  id: string;
  registration: string | null;
  email: string;
  campus: CampusDetailsAuthDTO;
  groups: GroupDetaislAuthDTO[];
};
