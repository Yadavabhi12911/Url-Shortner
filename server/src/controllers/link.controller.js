import prisma from '../config/db.js';
import { nanoid } from 'nanoid';
import { isValidUrl } from '../utils.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// Helper for validation (could be in a separate validator)
const isValidUrlHelper = (string) => {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
};

const createLink = asyncHandler(async (req, res) => {
    const { url, code } = req.body;

    if (!url || !isValidUrlHelper(url)) {
        throw new ApiError(400, "Invalid URL");
    }

    let shortCode = code;
    if (!shortCode) {
        shortCode = nanoid(6);
    } else if (!/^[A-Za-z0-9]{6,8}$/.test(shortCode)) {
        throw new ApiError(400, "Code must be 6-8 alphanumeric characters");
    }

    try {
        const link = await prisma.link.create({
            data: {
                originalUrl: url,
                code: shortCode,
            },
        });
        res.status(201).json(new ApiResponse(201, link, "Link created successfully"));
    } catch (error) {
        if (error.code === 'P2002') {
            throw new ApiError(409, "Code already exists");
        }
        throw error;
    }
});

const getLinks = asyncHandler(async (req, res) => {
    const links = await prisma.link.findMany({
        orderBy: { createdAt: 'desc' },
    });
    res.json(new ApiResponse(200, links, "Links fetched successfully"));
});

const getLinkStats = asyncHandler(async (req, res) => {
    const { code } = req.params;
    const link = await prisma.link.findUnique({
        where: { code },
    });

    if (!link) {
        throw new ApiError(404, "Link not found");
    }

    res.json(new ApiResponse(200, link, "Link stats fetched successfully"));
});

const deleteLink = asyncHandler(async (req, res) => {
    const { code } = req.params;
    try {
        await prisma.link.delete({
            where: { code },
        });
        res.status(200).json(new ApiResponse(200, null, "Link deleted successfully"));
    } catch (error) {
        if (error.code === 'P2025') {
            throw new ApiError(404, "Link not found");
        }
        throw error;
    }
});

const redirectLink = asyncHandler(async (req, res) => {
    const { code } = req.params;
    const link = await prisma.link.findUnique({
        where: { code },
    });

    if (!link) {
        return res.status(404).send('Not Found'); // Redirects usually don't return JSON on error
    }

    await prisma.link.update({
        where: { code },
        data: {
            clicks: { increment: 1 },
            lastClickedAt: new Date(),
        },
    });

    res.redirect(link.originalUrl);
});

export {
    createLink,
    getLinks,
    getLinkStats,
    deleteLink,
    redirectLink
};
