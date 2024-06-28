export const tablesData = [
    {
      name: 'blog',
      id:1,
      data: [
        { field: 'blog_id', type: 'bigint' },
        { field: 'title', type: 'varchar(100)' },
        { field: 'content', type: 'text' },
        { field: 'author_id', type: 'bigint' },
        { field: 'created_at', type: 'datetime' },
        { field: 'updated_at', type: 'datetime' }
      ]
    },
    {
      name: 'comments',
      id:2,
      data: [
        { field: 'comment_id', type: 'bigint' },
        { field: 'blog_id', type: 'bigint' },
        { field: 'author_id', type: 'bigint' },
        { field: 'comment_text', type: 'text' },
        { field: 'created_at', type: 'datetime' }
      ]
    },
    {
      name: 'users',
      id:3,
      data: [
        { field: 'user_id', type: 'bigint' },
        { field: 'username', type: 'varchar(50)' },
        { field: 'email', type: 'varchar(100)' },
        { field: 'password', type: 'varchar(255)' },
        { field: 'created_at', type: 'datetime' }
      ]
    },
    {
      name: 'categories',
      id:4,
      data: [
        { field: 'category_id', type: 'bigint' },
        { field: 'category_name', type: 'varchar(50)' }
      ]
    },
    {
      name: 'tags',
      id:5,
      data: [
        { field: 'tag_id', type: 'bigint' },
        { field: 'tag_name', type: 'varchar(50)' }
      ]
    },
    {
      name: 'post_tags',
      id:6,
      data: [
        { field: 'post_tag_id', type: 'bigint' },
        { field: 'post_id', type: 'bigint' },
        { field: 'tag_id', type: 'bigint' }
      ]
    },
    {
      name: 'profiles',
      id:7,
      data: [
        { field: 'profile_id', type: 'bigint' },
        { field: 'user_id', type: 'bigint' },
        { field: 'bio', type: 'text' },
        { field: 'avatar_url', type: 'varchar(255)' }
      ]
    },
    {
      name: 'likes',
      id:8,
      data: [
        { field: 'like_id', type: 'bigint' },
        { field: 'user_id', type: 'bigint' },
        { field: 'blog_id', type: 'bigint' },
        { field: 'created_at', type: 'datetime' }
      ]
    },
    {
      name: 'subscriptions',
      id:9,
      data: [
        { field: 'subscription_id', type: 'bigint' },
        { field: 'user_id', type: 'bigint' },
        { field: 'plan', type: 'varchar(50)' },
        { field: 'status', type: 'varchar(50)' },
        { field: 'created_at', type: 'datetime' }
      ]
    },
    {
      name: 'payments',
      id:10,
      data: [
        { field: 'payment_id', type: 'bigint' },
        { field: 'user_id', type: 'bigint' },
        { field: 'amount', type: 'decimal(10,2)' },
        { field: 'payment_date', type: 'datetime' }
      ]
    }
  ];
  