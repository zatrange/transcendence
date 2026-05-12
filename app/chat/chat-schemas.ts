
import { z } from "zod";


export const UserDataSchema = z.object({
    user_id: z.number(),
    username: z.string(),
    avatar: z.string().nullable().optional(),
});

export const MsgDataSchema = z.object({
    content: z.string(),
    room: z.string().optional(),
    conversation_id: z.number(),
    sender_id: z.number(),
    created_at: z.string(),
    isSeen: z.boolean().optional(),
});


export const TypeDataSchema = z.object({
    room: z.string(),
    conversation_id: z.number(),
    sender_id: z.number(),
    other_user_id: z.number(),
    checker: z.boolean(),
});


export const TypeDataSeenSchema = z.object({
    conversation_id: z.number(),
    other_user_id: z.number(),
});


export const BlockEventSchema = z.object({
    blocker_id: z.number(),
    blocked_id: z.number(),
});

export type UserData = z.infer<typeof UserDataSchema>;
export type MsgData = z.infer<typeof MsgDataSchema>;
export type TypeData = z.infer<typeof TypeDataSchema>;
export type TypeDataSeen = z.infer<typeof TypeDataSeenSchema>;
export type BlockEvent = z.infer<typeof BlockEventSchema>;


export const UnreadCountsSchema = z.record(z.string().or(z.number()), z.number());


export const ConversationSchema = z.object({
    id: z.number(),
    user1_id: z.number(),
    user2_id: z.number(),
});

export const FriendsListSchema = z.object({
    data: z.array(UserDataSchema)
});

export const BlockCheckSchema = z.object({
    blocked: z.number()
});

export const FriendshipStatusSchema = z.object({
    success: z.boolean(),
    isFriend: z.boolean()
});

export const CheckRequestSchema = z.object({
    success: z.boolean(),
    hasPendingRequest: z.boolean()
});

export const OtherUserSchema = z.object({
    success: z.boolean(),
    data: z.array(z.object({
        user_id: z.number(),
        username: z.string(),
        avatar: z.string().nullable().optional()
    }))
});

export const PendingNotificationsSchema = z.object({
    success: z.boolean(),
    data: z.array(z.object({
        id: z.number(),
        type: z.string(),
        from: z.number(),
        to: z.number(),
        fromUsername: z.string(),
        createdAt: z.string()
    }))
});


export const AuthMeSchema = z.object({
    success: z.boolean(),
    user: z.object({
        user_id: z.number(),
        username: z.string(),
        avatar: z.string().nullable().optional()
    }).passthrough()
});
