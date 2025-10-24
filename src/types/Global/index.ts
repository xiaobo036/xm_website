interface ServiceInfoType {
  id: number;
  title: string;
  list: {
    name: string;
    target: string;
  }[];
}

type SiteInfoType = {
  id: number;
  target: string;
  name: string;
  sep?: boolean;
};

type ImageListType = {
  id: number;
  source: string;
  target: string;
};

export type { ServiceInfoType, SiteInfoType, ImageListType };
