import { Profile } from "../models/profile.model.js";

type CreateProfileData = {
  bio: string;
  avatar: string;
  address: string;
  userId: number;
};

type UpdateProfileData = Partial<CreateProfileData>;

export class ProfileService {

  // CREATE PROFILE
  async createProfile(data: CreateProfileData): Promise<Profile> {
    const profile = await Profile.create(data);
    return profile;
  }

  // GET ALL PROFILES
  async getAllProfiles(): Promise<Profile[]> {
    const profiles = await Profile.findAll();
    return profiles;
  }

  // GET PROFILE BY PROFILE ID
  async getProfileById(id: number): Promise<Profile | null> {
    const profile = await Profile.findByPk(id);
    return profile;
  }

  // GET PROFILE BY USER ID (VERY IMPORTANT for 1:1 relation)
  async getProfileByUserId(userId: number): Promise<Profile | null> {
    const profile = await Profile.findOne({
      where: { userId },
    });
    return profile;
  }

  // UPDATE PROFILE
  async updateProfile(
    id: number,
    data: UpdateProfileData
  ): Promise<Profile | null> {

    const profile = await Profile.findByPk(id);

    if (!profile) {
      return null;
    }

    await profile.update({
      ...data, updatedAt:new Date(),
    });
    return profile;
  }

  // DELETE PROFILE
  async deleteProfile(id: number): Promise<Profile | null> {
    const profile = await Profile.findByPk(id);

    if (!profile) {
      return null;
    }

    await profile.destroy();
    return profile;
  }
}

export default new ProfileService();