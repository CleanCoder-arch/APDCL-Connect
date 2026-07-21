const supabase = require("../../config/supabase");

class PostService {

  // ==========================================
  // CREATE POST
  // ==========================================
  async createPost(employeeId, postData) {
    const { title, content } = postData;

    const { data, error } = await supabase
      .from("posts")
      .insert([
        {
          employee_id: employeeId,
          title,
          content,
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }


  // ==========================================
// GET ALL POSTS
// ==========================================

async getAllPosts() {

  const { data, error } = await supabase
    .from("posts")
    .select(`
      id,
      title,
      content,
      created_at,
      updated_at,
      employee_id,
      employees!posts_employee_id_fkey(
        id,
        full_name,
        employee_code
      )
    `)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  const posts = await Promise.all(

    data.map(async (post) => {

      // ===========================
      // Comment Count
      // ===========================

      const { count: commentCount } = await supabase
        .from("post_comments")
        .select("*", {
          count: "exact",
          head: true,
        })
        .eq("post_id", post.id);

      // ===========================
      // Votes
      // ===========================

      const { data: votes } = await supabase
        .from("post_votes")
        .select("vote_type")
        .eq("post_id", post.id);

      const agreeCount =
        votes?.filter(
          vote => vote.vote_type === "AGREE"
        ).length || 0;

      const disagreeCount =
        votes?.filter(
          vote => vote.vote_type === "DISAGREE"
        ).length || 0;

      return {

        ...post,

        agree_count: agreeCount,

        disagree_count: disagreeCount,

        comment_count: commentCount || 0,

      };

    })

  );

  return posts;

}


  // ==========================================
  // GET MY POSTS
  // ==========================================
  async getMyPosts(employeeId) {
    const { data, error } = await supabase
      .from("posts")
      .select(`
        id,
        title,
        content,
        created_at,
        updated_at
      `)
      .eq("employee_id", employeeId)
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }


  // ==========================================
  // GET POST BY ID
  // ==========================================
  async getPostById(id) {
    const { data, error } = await supabase
      .from("posts")
      .select(`
        id,
        title,
        content,
        created_at,
        updated_at,
        employee_id,
        employees!posts_employee_id_fkey(
          id,
          full_name,
          employee_code
        )
      `)
      .eq("id", id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }


  // ==========================================
  // DELETE POST
  // ==========================================
  async deletePost(id) {
    const { data, error } = await supabase
      .from("posts")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }

  async addComment(postId, employeeId, comment) {
    // Check if post exists
    const { data: post, error: postError } = await supabase
      .from("posts")
      .select("id")
      .eq("id", postId)
      .single();

    if (postError || !post) {
      throw new Error("Post not found");
    }

    // Insert comment
    const { data, error } = await supabase
      .from("post_comments")
      .insert({
        post_id: postId,
        employee_id: employeeId,
        comment,
      })
      .select(`
      id,
      post_id,
      employee_id,
      comment,
      created_at,
      employees(
        id,
        full_name,
        employee_code
      )
    `)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }


  async getPostComments(postId) {
    const { data, error } = await supabase
      .from("post_comments")
      .select(`
      id,
      post_id,
      employee_id,
      comment,
      created_at,
      updated_at,
      employees(
        id,
        full_name,
        employee_code
      )
    `)
      .eq("post_id", postId)
      .order("created_at", {
        ascending: true,
      });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }
}

module.exports = new PostService();