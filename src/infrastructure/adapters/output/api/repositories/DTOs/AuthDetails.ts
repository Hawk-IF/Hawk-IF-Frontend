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
  email: string;
  groups: GroupDetaislAuthDTO[];
};

export type UserDetailsAuthDTO = UserSimpleDetailsAuthDTO & {
  id: string;
  registration: string | null;
  campus: CampusDetailsAuthDTO;
  groups: GroupDetaislAuthDTO[];
};
