import type { Request, Response, NextFunction } from "express";
import ProfileService from "../service/profile.service.js";

export const createProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { bio, avatar, address, userId } = req.body;

    const profile = await ProfileService.createProfile({
      bio,
      avatar,
      address,
      userId,
    });

    res
      .status(201)
      .json({ message: "Profile created successfully", data: profile });
  } catch (err) {
    next(err);
  }
};

export const getAllProfiles = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const profiles = await ProfileService.getAllProfiles();

    res
      .status(200)
      .json({ message: "Profiles fetched successfully", data: profiles });
  } catch (err) {
    next(err);
  }
};

export const getProfileById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    const profile = await ProfileService.getProfileById(id);

    res
      .status(200)
      .json({ message: "Profile fetched successfully", data: profile });
  } catch (err) {
    next(err);
  }
};

export const getProfileByUserId = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = Number(req.params.userId);

    const profile = await ProfileService.getProfileByUserId(userId);

    res
      .status(200)
      .json({ message: "Profile fetched successfully", data: profile });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const { bio, avatar, address } = req.body;

    const updatedProfile = await ProfileService.updateProfile(id, {
      bio,
      avatar,
      address,
    });

    res.status(200).json({
      message: "Profile updated successfully",
      data: updatedProfile,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    const deletedProfile = await ProfileService.deleteProfile(id);

    res.status(200).json({
      message: "Profile deleted successfully",
      data: deletedProfile,
    });
  } catch (err) {
    next(err);
  }
};