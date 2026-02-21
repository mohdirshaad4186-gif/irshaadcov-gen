"use server";

import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";

export async function getLetter(id: number) {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const letter = await db.query.coverLetters.findFirst({
        where: and(
            eq(coverLetters.id, id),
            eq(coverLetters.userId, userId)
        )
    });

    return letter;
}
