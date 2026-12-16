import { demoDentists } from "@/content/demo-content";
import { sobiaDoctorId, sobiaName } from "@/modules/doctors/sobia-name";
import type { DoctorRecord } from "@/modules/doctors/doctor.types";

const sobiaZulfaqar = demoDentists.find(
  (dentist) => dentist.id === sobiaDoctorId,
);

if (!sobiaZulfaqar) {
  throw new Error(
    `The verified ${sobiaName.en} record is required for the homepage.`,
  );
}

export const featuredHomepageDentist: DoctorRecord = {
  ...sobiaZulfaqar,
  image: "/images/demo/featureDoctor.avif",
  isFeatured: true,
};
