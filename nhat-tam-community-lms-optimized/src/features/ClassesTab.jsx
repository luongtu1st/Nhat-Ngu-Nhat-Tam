const safeUsers = Array.isArray(users) ? users : [];
  const effectiveRole = getEffectiveSystemRole(currentUser);
  const isDeputyAdminOrUp = Boolean(currentUser && isAnyAdminRole(currentUser.systemRole));
  const canEditClasses = Boolean(currentUser && isSuperOrDeputy(effectiveRole));
  const isVolunteerTeacher = currentUser?.memberType === 'teacher';

  const getUserById = (id) => safeUsers.find((u) => u && u.id === id);
