const supabase = require("../../config/supabase");

class VoteService {
    async votePost(postId, employeeId, voteType) {
        if (
            voteType !== "UPVOTE" &&
            voteType !== "DOWNVOTE"
        ) {
            throw new Error(
                "Vote type must be UPVOTE or DOWNVOTE"
            );
        }

        // Check if post exists
        const { data: post, error: postError } =
            await supabase
                .from("posts")
                .select("id")
                .eq("id", postId)
                .single();

        if (postError || !post) {
            throw new Error("Post not found");
        }

        // Check existing vote
        const { data: existingVote } =
            await supabase
                .from("post_votes")
                .select("*")
                .eq("post_id", postId)
                .eq("employee_id", employeeId)
                .maybeSingle();

        // If same vote clicked again → remove vote
        if (
            existingVote &&
            existingVote.vote_type === voteType
        ) {
            const { error } = await supabase
                .from("post_votes")
                .delete()
                .eq("id", existingVote.id);

            if (error) {
                throw new Error(error.message);
            }

            return {
                action: "REMOVED",
                voteType: null,
            };
        }

        // If vote exists but different → change vote
        if (existingVote) {
            const { data, error } = await supabase
                .from("post_votes")
                .update({
                    vote_type: voteType,
                    updated_at: new Date().toISOString(),
                })
                .eq("id", existingVote.id)
                .select()
                .single();

            if (error) {
                throw new Error(error.message);
            }

            return {
                action: "UPDATED",
                voteType: data.vote_type,
            };
        }

        // Create new vote
        const { data, error } = await supabase
            .from("post_votes")
            .insert({
                post_id: postId,
                employee_id: employeeId,
                vote_type: voteType,
            })
            .select()
            .single();

        if (error) {
            throw new Error(error.message);
        }

        return {
            action: "CREATED",
            voteType: data.vote_type,
        };
    }

    async getPostVotes(postId, employeeId) {
        const { data: votes, error } = await supabase
            .from("post_votes")
            .select(`
      id,
      vote_type,
      created_at,
      employee_id,
      employees (
        id,
        full_name,
        employee_code
      )
    `)
            .eq("post_id", postId);

        if (error) {
            throw new Error(error.message);
        }

        // Separate upvotes
        const upvoteList = votes
            .filter(
                (vote) =>
                    vote.vote_type === "UPVOTE"
            )
            .map((vote) => ({
                id: vote.employees?.id,
                fullName:
                    vote.employees?.full_name,
                employeeCode:
                    vote.employees?.employee_code,
            }));

        // Separate downvotes
        const downvoteList = votes
            .filter(
                (vote) =>
                    vote.vote_type === "DOWNVOTE"
            )
            .map((vote) => ({
                id: vote.employees?.id,
                fullName:
                    vote.employees?.full_name,
                employeeCode:
                    vote.employees?.employee_code,
            }));

        // Find current user's vote
        const myVote = votes.find(
            (vote) =>
                vote.employee_id === employeeId
        );

        return {
            upvotes: upvoteList.length,

            downvotes: downvoteList.length,

            userVote:
                myVote?.vote_type || null,

            upvotedBy: upvoteList,

            downvotedBy: downvoteList,
        };
    }
}

module.exports = new VoteService();