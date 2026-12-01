/* Copyright © Matbaa Paper:
   This deliverable is considered Developed Content. */

import { Pencil } from "lucide-react";
import { profileCardTokens as tokens } from "./ProfileCard.tokens";
import type { ProfileCardProps } from "./ProfileCard.types";
import { ProfileField } from "../ProfileField";
import { getInitials } from "@/modules/profile/components";
import { AvatarGroup } from "@/shared/components/custom";
import { Button, Headline, Typography } from "@/shared/components/ui";

export const ProfileCard = ({
  fullName,
  role,
  department,
  position,
  phone,
  onChangePassword,
}: ProfileCardProps) => {
  return (
    <div className={tokens.root}>
      <div className={tokens.header}>
        <AvatarGroup
          fallback="SA"
          classNames={{
            root: "size-16",
            fallback: "bg-green-40 w-full text-2xl",
          }}
        />
        <div className={tokens.headerInfo}>
          <Headline variant="h3" className={tokens.name}>
            {getInitials(fullName)}
          </Headline>
          <Typography className={tokens.role}>{role ?? "-"}</Typography>
        </div>
      </div>
      <div className={tokens.fields}>
        <ProfileField label="Bo'lim" value={department} />
        <ProfileField label="Lavozim" value={position} />
        <ProfileField label="Telefon" value={phone} />
      </div>
      <Button
        variant="success"
        className={tokens.button}
        onClick={onChangePassword}
      >
        <Pencil />
        Parolni o'zgartirish
      </Button>
    </div>
  );
};
